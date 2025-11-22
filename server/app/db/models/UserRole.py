from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 13) User Roles
# ----------------------
class UserRole(Base):
    __tablename__ = 'user_roles'

    user_id = Column(Integer, primary_key=True)
    role_id = Column(Integer, primary_key=True)

    def to_dict(self):
        return {
            "user_id": self.user_id,
            "role_id": self.role_id
        }

