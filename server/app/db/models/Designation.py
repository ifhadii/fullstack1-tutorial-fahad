from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 3) Designations
# ----------------------
class Designation(Base):
    __tablename__ = 'designations'

    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(150), nullable=False)
    level = Column(Integer, default=1)
    department_id = Column(Integer, ForeignKey('departments.id', ondelete='SET NULL'))
    created_at = Column(DateTime, default=datetime.utcnow)

    users = relationship('User', back_populates='designation')
    department = relationship('Department')

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "level": self.level,
            "department_id": self.department_id,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }
