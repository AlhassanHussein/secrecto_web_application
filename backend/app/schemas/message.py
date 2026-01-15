from pydantic import BaseModel


class SendMessage(BaseModel):
	receiver: str
	message: str

