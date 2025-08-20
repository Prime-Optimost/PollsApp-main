from django.shortcuts import render
from rest_framework import status, generics
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User

from .serializers import UserRegistrationSerializer, UserSerializer


# Create your views here.

class UserRegistrationView(generics.CreateAPIView):
	queryset = User.objects.all()
	serializer_class = UserRegistrationSerializer
	permission_classes = [AllowAny]

	def create(self, request, *args, **kwargs):
		serializer = self.get_serializer(data=request.data)
		if serializer.is_valid():
			user = serializer.save()
			login(request, user)
			return Response({
				'user': UserSerializer(user).data,
				'message': 'User registered successfully'
			}, status=status.HTTP_201_CREATED)
		return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class UserLoginView(APIView):
	permission_classes = [AllowAny]

	def post(self, request):
		username = request.data.get('username')
		password = request.data.get('password')
		
		if username and password:
			user = authenticate(username=username, password=password)
			if user:
				login(request, user)
				return Response({
					'user': UserSerializer(user).data,
					'message': 'Login successful'
				})
			else:
				return Response({
					'error': 'Invalid credentials'
				}, status=status.HTTP_401_UNAUTHORIZED)
		else:
			return Response({
				'error': 'Username and password are required'
			}, status=status.HTTP_400_BAD_REQUEST)


class UserLogoutView(APIView):
	permission_classes = [IsAuthenticated]

	def post(self, request):
		logout(request)
		return Response({
			'message': 'Logout successful'
		})


class CurrentUserView(APIView):
	permission_classes = [IsAuthenticated]

	def get(self, request):
		return Response({
			'user': UserSerializer(request.user).data
		})
