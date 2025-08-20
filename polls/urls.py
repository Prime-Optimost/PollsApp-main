from django.urls import path
from .views import QuestionListCreateView, QuestionDetailView, ChoiceVoteView


urlpatterns = [
	path('questions/', QuestionListCreateView.as_view(), name='question-list-create'),
	path('questions/<int:pk>/', QuestionDetailView.as_view(), name='question-detail'),
	path('choices/<int:pk>/vote/', ChoiceVoteView.as_view(), name='choice-vote'),
]


