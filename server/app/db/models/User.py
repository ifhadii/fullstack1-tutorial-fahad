from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 1) Users
# ----------------------
class User(Base):
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True, autoincrement=True)
    username = Column(String(100), unique=True, nullable=False)
    email = Column(String(200), unique=True)
    password_hash = Column(String(255), nullable=False)
    full_name = Column(String(200))
    department_id = Column(Integer, ForeignKey('departments.id', ondelete='SET NULL'))
    designation_id = Column(Integer, ForeignKey('designations.id', ondelete='SET NULL'))
    is_active = Column(Boolean, default=True)
    hire_date = Column(Date)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    department = relationship('Department', back_populates='users')
    designation = relationship('Designation', back_populates='users')
    skills = relationship('UserSkill', back_populates='user')
    certifications = relationship('UserCertification', back_populates='user')

    def to_dict(self):
        return {
            "id": self.id,
            "username": self.username,
            "email": self.email,
            "full_name": self.full_name,
            "department_id": self.department_id,
            "designation_id": self.designation_id,
            "is_active": self.is_active,
            "hire_date": self.hire_date.isoformat() if self.hire_date else None,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None
        }
