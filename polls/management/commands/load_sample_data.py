from django.core.management.base import BaseCommand
from polls.models import Question, Choice

class Command(BaseCommand):
    help = 'Load sample poll questions into the database'

    def handle(self, *args, **options):
        sample_questions = [
            {
                "text": "Do you prefer coffee or tea?",
                "choices": [
                    {"text": "Coffee", "votes": 0},
                    {"text": "Tea", "votes": 0}
                ]
            },
            {
                "text": "Which season is the best?",
                "choices": [
                    {"text": "Winter", "votes": 0},
                    {"text": "Summer", "votes": 0}
                ]
            },
            {
                "text": "Would you rather travel to space or the deep sea?",
                "choices": [
                    {"text": "Space", "votes": 0},
                    {"text": "Deep Sea", "votes": 0}
                ]
            },
            {
                "text": "Which is the better pet?",
                "choices": [
                    {"text": "Dog", "votes": 0},
                    {"text": "Cat", "votes": 0}
                ]
            },
            {
                "text": "Do you enjoy working early in the morning or late at night?",
                "choices": [
                    {"text": "Morning", "votes": 0},
                    {"text": "Night", "votes": 0}
                ]
            },
            {
                "text": "Would you rather have the ability to fly or be invisible?",
                "choices": [
                    {"text": "Fly", "votes": 0},
                    {"text": "Invisible", "votes": 0}
                ]
            },
            {
                "text": "What's more important in life?",
                "choices": [
                    {"text": "Love", "votes": 0},
                    {"text": "Money", "votes": 0}
                ]
            },
            {
                "text": "Would you rather read a book or watch a movie?",
                "choices": [
                    {"text": "Book", "votes": 0},
                    {"text": "Movie", "votes": 0}
                ]
            },
            {
                "text": "Which fast food is superior?",
                "choices": [
                    {"text": "Burger", "votes": 0},
                    {"text": "Pizza", "votes": 0}
                ]
            },
            {
                "text": "Do you prefer texting or calling?",
                "choices": [
                    {"text": "Texting", "votes": 0},
                    {"text": "Calling", "votes": 0}
                ]
            },
            {
                "text": "Would you rather live in a big city or a small town?",
                "choices": [
                    {"text": "Big City", "votes": 0},
                    {"text": "Small Town", "votes": 0}
                ]
            },
            {
                "text": "Which is harder to give up?",
                "choices": [
                    {"text": "Phone", "votes": 0},
                    {"text": "Coffee", "votes": 0}
                ]
            },
            {
                "text": "Do you like sweet or savory food more?",
                "choices": [
                    {"text": "Sweet", "votes": 0},
                    {"text": "Savory", "votes": 0}
                ]
            },
            {
                "text": "Would you rather save time or save money?",
                "choices": [
                    {"text": "Time", "votes": 0},
                    {"text": "Money", "votes": 0}
                ]
            },
            {
                "text": "Which holiday is better?",
                "choices": [
                    {"text": "Christmas", "votes": 0},
                    {"text": "Halloween", "votes": 0}
                ]
            },
            {
                "text": "Would you rather always be too hot or too cold?",
                "choices": [
                    {"text": "Too Hot", "votes": 0},
                    {"text": "Too Cold", "votes": 0}
                ]
            },
            {
                "text": "Do you prefer mountains or beaches?",
                "choices": [
                    {"text": "Mountains", "votes": 0},
                    {"text": "Beaches", "votes": 0}
                ]
            },
            {
                "text": "Would you rather have free flights for life or free food for life?",
                "choices": [
                    {"text": "Flights", "votes": 0},
                    {"text": "Food", "votes": 0}
                ]
            },
            {
                "text": "Which is more relaxing?",
                "choices": [
                    {"text": "Music", "votes": 0},
                    {"text": "TV Shows", "votes": 0}
                ]
            },
            {
                "text": "Do you prefer mornings at home or nights out?",
                "choices": [
                    {"text": "Mornings at home", "votes": 0},
                    {"text": "Nights out", "votes": 0}
                ]
            }
        ]

        # Clear existing questions
        Question.objects.all().delete()
        self.stdout.write(self.style.SUCCESS('Cleared existing questions'))

        # Create new questions
        for i, question_data in enumerate(sample_questions, 1):
            question = Question.objects.create(text=question_data["text"])
            
            for choice_data in question_data["choices"]:
                Choice.objects.create(
                    question=question,
                    text=choice_data["text"],
                    votes=choice_data["votes"]
                )
            
            self.stdout.write(f'Created question {i}: {question.text}')

        self.stdout.write(
            self.style.SUCCESS(f'Successfully loaded {len(sample_questions)} sample questions')
        )
