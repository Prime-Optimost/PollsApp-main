from rest_framework import serializers
from .models import Question, Choice


class ChoiceSerializer(serializers.ModelSerializer):
	class Meta:
		model = Choice
		fields = ["id", "text", "votes"]


class QuestionSerializer(serializers.ModelSerializer):
	choices = ChoiceSerializer(many=True, read_only=True)

	class Meta:
		model = Question
		fields = ["id", "text", "pub_date", "choices"]


class QuestionCreateSerializer(serializers.ModelSerializer):
	choices = serializers.ListField(
		child=serializers.CharField(max_length=255), allow_empty=False, write_only=True
	)

	class Meta:
		model = Question
		fields = ["id", "text", "choices"]

	def create(self, validated_data):
		choice_texts = validated_data.pop("choices", [])
		question = Question.objects.create(**validated_data)
		Choice.objects.bulk_create([
			Choice(question=question, text=choice_text)
			for choice_text in choice_texts
		])
		return question


