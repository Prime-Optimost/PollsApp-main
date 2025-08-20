from django.db import models
from django.contrib.auth.models import User


class Question(models.Model):
	text = models.CharField(max_length=255)
	pub_date = models.DateTimeField(auto_now_add=True)

	def __str__(self) -> str:
		return self.text


class Choice(models.Model):
	question = models.ForeignKey(Question, related_name='choices', on_delete=models.CASCADE)
	text = models.CharField(max_length=255)
	votes = models.PositiveIntegerField(default=0)

	def __str__(self) -> str:
		return f"{self.text} ({self.votes})"


class Vote(models.Model):
	user = models.ForeignKey(User, on_delete=models.CASCADE)
	choice = models.ForeignKey(Choice, on_delete=models.CASCADE)
	voted_at = models.DateTimeField(auto_now_add=True)

	class Meta:
		unique_together = ['user', 'choice']

	def __str__(self) -> str:
		return f"{self.user.username} voted for {self.choice.text}"
