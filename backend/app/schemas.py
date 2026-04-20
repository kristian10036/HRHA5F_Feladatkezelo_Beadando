from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, EmailStr

from app.models import TaskPriority, TaskStatus


class RegisterRequest(BaseModel):
    name: str
    email: EmailStr
    password: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: int
    name: str
    email: str
    createdAt: datetime

    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    @classmethod
    def from_orm_with_alias(cls, obj):
        return cls(
            id=obj.id,
            name=obj.name,
            email=obj.email,
            createdAt=obj.created_at,
        )


class AuthResponse(BaseModel):
    token: str
    user: UserOut


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TaskCreate(BaseModel):
    title: str
    description: Optional[str] = None
    status: TaskStatus = TaskStatus.teendo
    priority: TaskPriority = TaskPriority.kozepes
    due_date: Optional[datetime] = None


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[TaskStatus] = None
    priority: Optional[TaskPriority] = None
    due_date: Optional[datetime] = None


class TaskStatusUpdate(BaseModel):
    status: TaskStatus


class TaskOut(BaseModel):
    id: int
    userId: int
    title: str
    description: Optional[str]
    status: TaskStatus
    priority: TaskPriority
    dueDate: Optional[datetime]
    createdAt: datetime
    updatedAt: datetime

    model_config = ConfigDict(from_attributes=True)

    @classmethod
    def from_orm_task(cls, task):
        return cls(
            id=task.id,
            userId=task.user_id,
            title=task.title,
            description=task.description,
            status=task.status,
            priority=task.priority,
            dueDate=task.due_date,
            createdAt=task.created_at,
            updatedAt=task.updated_at,
        )


class StatsSummary(BaseModel):
    total: int
    teendo: int
    folyamatban: int
    kesz: int
    magasPrioritas: int
    lejart: int
