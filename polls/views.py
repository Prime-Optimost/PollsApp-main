from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.shortcuts import get_object_or_404
from django.db import transaction

from .models import Question, Choice, Vote
from .serializers import QuestionSerializer, QuestionCreateSerializer


class QuestionListCreateView(generics.ListCreateAPIView):
	queryset = Question.objects.prefetch_related('choices').order_by('-pub_date')
	
	def get_permissions(self):
		if self.request.method == 'POST':
			return [IsAuthenticated()]
		return [AllowAny()]
	
	def get_serializer_class(self):
		if self.request.method == 'POST':
			return QuestionCreateSerializer
		return QuestionSerializer


class QuestionDetailView(generics.RetrieveAPIView):
	queryset = Question.objects.prefetch_related('choices')
	serializer_class = QuestionSerializer
	permission_classes = [AllowAny]


class ChoiceVoteView(APIView):
	permission_classes = [IsAuthenticated]

	def post(self, request, pk: int):
		choice = get_object_or_404(Choice, pk=pk)
		
		# Check if user already voted for this choice
		if Vote.objects.filter(user=request.user, choice=choice).exists():
			return Response({
				'error': 'You have already voted for this choice'
			}, status=status.HTTP_400_BAD_REQUEST)
		
		# Check if user voted for any choice in this question
		question_vote = Vote.objects.filter(user=request.user, choice__question=choice.question).first()
		if question_vote:
			return Response({
				'error': 'You have already voted in this poll'
			}, status=status.HTTP_400_BAD_REQUEST)
		
		with transaction.atomic():
			# Create vote record
			Vote.objects.create(user=request.user, choice=choice)
			# Update choice vote count
			choice.votes = choice.votes + 1
			choice.save(update_fields=['votes'])
		
		return Response({
			"id": choice.id, 
			"votes": choice.votes,
			"message": "Vote recorded successfully"
		}, status=status.HTTP_200_OK)
