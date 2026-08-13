from sqlalchemy import Column, Integer, String
from database import Base


class Student(Base):

    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String(100), nullable=False)

    email = Column(String(100), nullable=False)

    phone = Column(String(20), nullable=False)

    dob = Column(String(30))

    gender = Column(String(20))

    course = Column(String(100))

    address = Column(String(500))

    file_name = Column(String(255))

    file_path = Column(String(500))

    status = Column(
        String(30),
        default="Pending"
    )