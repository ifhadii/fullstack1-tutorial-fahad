from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 2) Departments
# ----------------------
class Department(Base):
    __tablename__ = 'departments'

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(150), nullable=False)
    description = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    users = relationship('User', back_populates='department')

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }
