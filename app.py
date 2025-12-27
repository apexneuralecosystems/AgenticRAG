"""
FastAPI backend for the Agentic RAG application.
Provides REST API endpoints and proxies requests to the LitServe API.
"""

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, validator
from typing import List, Optional
import httpx
import os
from datetime import datetime
from contextlib import asynccontextmanager

# ==================== Configuration ====================
LITSERVE_URL = os.getenv('LITSERVE_URL', 'http://localhost:8000')
QUERY_HISTORY: List[dict] = []

# ==================== Pydantic Models ====================

class QueryRequest(BaseModel):
    """Request model for query endpoint."""
    query: str = Field(..., min_length=1, max_length=5000, description="The query text")
    
    @validator('query')
    def query_must_not_be_empty(cls, v):
        if not v or not v.strip():
            raise ValueError('Query cannot be empty or whitespace')
        return v.strip()

    class Config:
        schema_extra = {
            "example": {
                "query": "What is quantum computing?"
            }
        }


class QueryResponse(BaseModel):
    """Response model for query endpoint."""
    success: bool = Field(..., description="Whether the query was successful")
    response: str = Field(..., description="The AI-generated response")
    timestamp: str = Field(..., description="ISO timestamp of the response")

    class Config:
        schema_extra = {
            "example": {
                "success": True,
                "response": "Quantum computing is...",
                "timestamp": "2025-12-26T10:30:00.000000"
            }
        }


class HistoryItem(BaseModel):
    """Model for a single history item."""
    id: int = Field(..., description="Unique identifier for the history item")
    query: str = Field(..., description="The original query")
    response: str = Field(..., description="The AI response")
    timestamp: str = Field(..., description="ISO timestamp")

    class Config:
        schema_extra = {
            "example": {
                "id": 1,
                "query": "What is quantum computing?",
                "response": "Quantum computing is...",
                "timestamp": "2025-12-26T10:30:00.000000"
            }
        }


class HistoryResponse(BaseModel):
    """Response model for history endpoint."""
    success: bool = Field(True, description="Whether the request was successful")
    history: List[HistoryItem] = Field(..., description="List of query history items")


class ClearHistoryResponse(BaseModel):
    """Response model for clear history endpoint."""
    success: bool = Field(True, description="Whether the operation was successful")
    message: str = Field(..., description="Success message")


class HealthResponse(BaseModel):
    """Response model for health check endpoint."""
    web_app: str = Field(..., description="Status of the web application")
    litserve_api: str = Field(..., description="Status of the LitServe API")
    timestamp: str = Field(..., description="ISO timestamp")

    class Config:
        schema_extra = {
            "example": {
                "web_app": "healthy",
                "litserve_api": "healthy",
                "timestamp": "2025-12-26T10:30:00.000000"
            }
        }


class ErrorResponse(BaseModel):
    """Standard error response model."""
    error: str = Field(..., description="Error message")

    class Config:
        schema_extra = {
            "example": {
                "error": "Query cannot be empty"
            }
        }


# ==================== Lifespan Management ====================

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan context manager for startup and shutdown events."""
    # Startup
    print("=" * 60)
    print("🚀 Agentic RAG FastAPI Backend")
    print("=" * 60)
    print(f"📡 LitServe API URL: {LITSERVE_URL}")
    print(f"🔌 API Backend: http://localhost:5000")
    print(f"⚛️  React Frontend: http://localhost:3000")
    print(f"📚 API Docs: http://localhost:5000/docs")
    print(f"📖 ReDoc: http://localhost:5000/redoc")
    print("=" * 60)
    print("\n⚠️  Make sure these are running:")
    print("   1. LitServe API: python server.py (port 8000)")
    print("   2. React Frontend: cd frontend && npm run dev (port 3000)\n")
    
    yield
    
    # Shutdown
    print("\n👋 Shutting down FastAPI backend...")


# ==================== FastAPI App ====================

app = FastAPI(
    title="Agentic RAG API",
    description="REST API backend for Agentic RAG application with AI-powered query processing",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# ==================== CORS Middleware ====================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==================== Helper Functions ====================

async def extract_response_text(result: dict) -> str:
    """Extract response text from LitServe API result."""
    if 'output' in result:
        output = result['output']
        if isinstance(output, dict) and 'raw' in output:
            return output['raw']
        return str(output)
    return str(result)


# ==================== API Endpoints ====================

@app.post(
    "/api/query",
    response_model=QueryResponse,
    status_code=status.HTTP_200_OK,
    responses={
        400: {"model": ErrorResponse, "description": "Bad Request - Invalid query"},
        503: {"model": ErrorResponse, "description": "Service Unavailable - Cannot connect to LitServe API"},
        504: {"model": ErrorResponse, "description": "Gateway Timeout - Query processing timeout"},
        500: {"model": ErrorResponse, "description": "Internal Server Error"},
    },
    summary="Submit a query to the AI agents",
    description="Forward a query to the LitServe API for AI-powered processing and store in history"
)
async def submit_query(request: QueryRequest) -> QueryResponse:
    """
    Submit a query to be processed by AI agents.
    
    The query is forwarded to the LitServe API which uses CrewAI agents
    (Researcher + Writer) to generate a comprehensive response.
    """
    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            payload = {'query': request.query}
            response = await client.post(f'{LITSERVE_URL}/predict', json=payload)
            response.raise_for_status()
            result = response.json()
        
        # Extract response text
        output_text = await extract_response_text(result)
        
        # Store in history
        history_entry = {
            'id': len(QUERY_HISTORY) + 1,
            'query': request.query,
            'response': output_text,
            'timestamp': datetime.now().isoformat()
        }
        QUERY_HISTORY.append(history_entry)
        
        return QueryResponse(
            success=True,
            response=output_text,
            timestamp=history_entry['timestamp']
        )
        
    except httpx.TimeoutException:
        raise HTTPException(
            status_code=status.HTTP_504_GATEWAY_TIMEOUT,
            detail='Request timeout. The query is taking too long to process.'
        )
    except httpx.ConnectError:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail='Cannot connect to the API server. Please ensure the server is running on port 8000.'
        )
    except httpx.HTTPStatusError as e:
        raise HTTPException(
            status_code=e.response.status_code,
            detail=f'API request failed: {str(e)}'
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f'An unexpected error occurred: {str(e)}'
        )


@app.get(
    "/api/history",
    response_model=HistoryResponse,
    status_code=status.HTTP_200_OK,
    summary="Get query history",
    description="Retrieve all stored query history items"
)
async def get_history() -> HistoryResponse:
    """
    Get all query history.
    
    Returns a list of all queries that have been processed,
    including the query text, response, and timestamp.
    """
    return HistoryResponse(
        success=True,
        history=[HistoryItem(**item) for item in QUERY_HISTORY]
    )


@app.delete(
    "/api/history",
    response_model=ClearHistoryResponse,
    status_code=status.HTTP_200_OK,
    summary="Clear query history",
    description="Delete all stored query history items"
)
async def clear_history() -> ClearHistoryResponse:
    """
    Clear all query history.
    
    Removes all stored history items from memory.
    This action cannot be undone.
    """
    global QUERY_HISTORY
    QUERY_HISTORY = []
    return ClearHistoryResponse(
        success=True,
        message='History cleared'
    )


@app.get(
    "/api/health",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="Health check",
    description="Check the health status of the API and LitServe connection"
)
async def health_check() -> HealthResponse:
    """
    Health check endpoint.
    
    Checks the status of both the web application and the LitServe API.
    Returns the health status of each component.
    """
    api_status = 'unreachable'
    
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            response = await client.get(f'{LITSERVE_URL}/health')
            api_status = 'healthy' if response.status_code == 200 else 'unhealthy'
    except Exception:
        api_status = 'unreachable'
    
    return HealthResponse(
        web_app='healthy',
        litserve_api=api_status,
        timestamp=datetime.now().isoformat()
    )


@app.get(
    "/",
    include_in_schema=False,
    summary="Root endpoint"
)
async def root():
    """Root endpoint redirects to API documentation."""
    return {
        "message": "Agentic RAG API",
        "version": "2.0.0",
        "docs": "/docs",
        "redoc": "/redoc",
        "health": "/api/health"
    }


# ==================== Main ====================

if __name__ == "__main__":
    import uvicorn
    
    uvicorn.run(
        "app:app",
        host="0.0.0.0",
        port=5000,
        reload=True,
        log_level="info"
    )
