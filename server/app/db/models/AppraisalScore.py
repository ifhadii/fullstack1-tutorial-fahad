from datetime import datetime
from sqlalchemy import Column, Integer, String, DateTime, Date, Text, DECIMAL, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from core.db import Base

# ----------------------
# 7) Appraisal Scores
# ----------------------
class AppraisalScore(Base):
    __tablename__ = 'appraisal_scores'

    id = Column(Integer, primary_key=True, autoincrement=True)
    appraisal_id = Column(Integer, ForeignKey('appraisals.id', ondelete='CASCADE'), nullable=False)
    kra_id = Column(Integer, ForeignKey('appraisal_kras.id', ondelete='CASCADE'), nullable=False)
    score = Column(DECIMAL(6, 2), nullable=False)
    max_score = Column(DECIMAL(6, 2), default=100)
    created_at = Column(DateTime, default=datetime.utcnow)

    appraisal = relationship('Appraisal', back_populates='scores')
    kra = relationship('AppraisalKRA')

    def to_dict(self):
        return {
            "id": self.id,
            "appraisal_id": self.appraisal_id,
            "kra_id": self.kra_id,
            "score": float(self.score),
            "max_score": float(self.max_score),
            "created_at": self.created_at.isoformat() if self.created_at else None
        }
