from datetime import date, datetime

from app.db.scripts import Scripts
from app.db.models import (
    User,
    Department,
    Role,
    Employee,
    AuditLog,
    KPTCategory,
    KPT,
    KPTTarget,
    KPTMeasurement,
    PerformanceReview,
    ReviewGoal,
)


class seed_sample_data(Scripts):
    """
    Populate the database with a single demo record for each table.
    
    Run with:
        python script.py 4_seed_sample_data
    """
    
    def run(self, *args, **kwargs):
        db_service = kwargs.get('db_service')
        if db_service is None:
            print("Database service not available")
            return
        
        session = None
        try:
            session = db_service.get_session()
            
            user = session.query(User).filter_by(username="demo.admin").first()
            if not user:
                user = User(username="demo.admin", email="demo.admin@example.com")
                user.set_password("password123")
                session.add(user)
                session.flush()
            
            department = session.query(Department).filter_by(name="Engineering").first()
            if not department:
                department = Department(
                    name="Engineering",
                    description="Builds and maintains all products.",
                )
                session.add(department)
                session.flush()
            
            role = session.query(Role).filter_by(name="Software Engineer").first()
            if not role:
                role = Role(
                    name="Software Engineer",
                    description="Delivers high-quality software features.",
                )
                session.add(role)
                session.flush()
            
            employee = session.query(Employee).filter_by(employee_number="EMP-0001").first()
            if not employee:
                employee = Employee(
                    employee_number="EMP-0001",
                    first_name="Aisha",
                    last_name="Rahman",
                    email="aisha.rahman@example.com",
                    department_id=department.id,
                    role_id=role.id,
                    hire_date=date(2022, 1, 10),
                    manager_id=None,
                    is_active=True,
                )
                session.add(employee)
                session.flush()
            
            kpt_category = session.query(KPTCategory).filter_by(name="Delivery").first()
            if not kpt_category:
                kpt_category = KPTCategory(
                    name="Delivery",
                    description="Measures delivery-oriented KPIs.",
                )
                session.add(kpt_category)
                session.flush()
            
            kpt = session.query(KPT).filter_by(code="KPT-ON-TIME").first()
            if not kpt:
                kpt = KPT(
                    code="KPT-ON-TIME",
                    name="On-Time Delivery",
                    category_id=kpt_category.id,
                    unit="percent",
                    direction=1,
                    description="Percentage of tasks delivered on time.",
                )
                session.add(kpt)
                session.flush()
            
            kpt_target = (
                session.query(KPTTarget)
                .filter_by(kpt_id=kpt.id, employee_id=employee.id)
                .first()
            )
            if not kpt_target:
                kpt_target = KPTTarget(
                    kpt_id=kpt.id,
                    target_value=95,
                    target_type="individual",
                    role_id=role.id,
                    employee_id=employee.id,
                    effective_from=date(2024, 1, 1),
                    effective_to=None,
                )
                session.add(kpt_target)
                session.flush()
            
            kpt_measurement = (
                session.query(KPTMeasurement)
                .filter_by(kpt_id=kpt.id, employee_id=employee.id)
                .first()
            )
            if not kpt_measurement:
                kpt_measurement = KPTMeasurement(
                    kpt_id=kpt.id,
                    employee_id=employee.id,
                    measured_value=96.5,
                    measured_at=datetime(2024, 6, 30, 12, 0, 0),
                    period_start=date(2024, 4, 1),
                    period_end=date(2024, 6, 30),
                    source="Demo import",
                )
                session.add(kpt_measurement)
                session.flush()
            
            performance_review = (
                session.query(PerformanceReview)
                .filter_by(employee_id=employee.id, review_period_start=date(2024, 1, 1))
                .first()
            )
            if not performance_review:
                performance_review = PerformanceReview(
                    employee_id=employee.id,
                    reviewer_id=employee.id,
                    review_period_start=date(2024, 1, 1),
                    review_period_end=date(2024, 6, 30),
                    overall_rating=4.5,
                    status="completed",
                )
                session.add(performance_review)
                session.flush()
            
            review_goal = (
                session.query(ReviewGoal)
                .filter_by(performance_review_id=performance_review.id, kpt_id=kpt.id)
                .first()
            )
            if not review_goal:
                review_goal = ReviewGoal(
                    performance_review_id=performance_review.id,
                    kpt_id=kpt.id,
                    target_value=95,
                    achieved_value=96.5,
                    weight=0.5,
                )
                session.add(review_goal)
                session.flush()
            
            audit_log = (
                session.query(AuditLog)
                .filter_by(action="seed_sample_data", actor_id=user.id)
                .first()
            )
            if not audit_log:
                audit_log = AuditLog(
                    actor_id=user.id,
                    action="seed_sample_data",
                    object_type="system",
                    object_id="seed-001",
                    details={"message": "Inserted demo dataset"},
                    created_at=datetime.utcnow(),
                )
                session.add(audit_log)
            
            session.commit()
            print("Sample data inserted (idempotent).")
        
        except Exception as exc:
            if session:
                session.rollback()
            raise RuntimeError(f"Failed to seed sample data: {exc}") from exc
        finally:
            if session:
                session.close()




