from pydantic import BaseModel, EmailStr


class StudentCreate(BaseModel):

    name: str

    email: EmailStr

    phone: str

    dob: str

    gender: str

    course: str

    address: str


class StudentUpdate(BaseModel):

    name: str

    email: EmailStr

    phone: str

    dob: str

    gender: str

    course: str

    address: str