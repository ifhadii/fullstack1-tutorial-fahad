from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 17) User Certifications
# ----------------------
class UserCertification(Base):
    __tablename__ = 'user_certifications'

    user_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'), primary_key=True)
    certification_id = Column(Integer, ForeignKey('certifications.id', ondelete='CASCADE'), primary_key=True)
    obtained_date = Column(Date)

    user = relationship('User', back_populates='certifications')
    certification = relationship('Certification')

    def to_dict(self):
        return {
            "user_id": self.user_id,
            "certification_id": self.certification_id,
            "obtained_date": self.obtained_date.isoformat() if self.obtained_date else None
        }

