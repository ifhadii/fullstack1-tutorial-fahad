from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 15) User Skills
# ----------------------
class UserSkill(Base):
    __tablename__ = 'user_skills'

    user_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'), primary_key=True)
    skill_id = Column(Integer, ForeignKey('skills.id', ondelete='CASCADE'), primary_key=True)
    level = Column(String(50), default='Intermediate')

    user = relationship('User', back_populates='skills')
    skill = relationship('Skill')

    def to_dict(self):
        return {
            "user_id": self.user_id,
            "skill_id": self.skill_id,
            "level": self.level
        }

