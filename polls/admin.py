from django.contrib import admin
from .models import Question, Choice, Vote


class ChoiceInline(admin.TabularInline):
	model = Choice
	extra = 0


@admin.register(Question)
class QuestionAdmin(admin.ModelAdmin):
	list_display = ("id", "text", "pub_date")
	search_fields = ("text",)
	ordering = ("-pub_date",)
	inlines = [ChoiceInline]


@admin.register(Choice)
class ChoiceAdmin(admin.ModelAdmin):
	list_display = ("id", "question", "text", "votes")
	list_select_related = ("question",)
	search_fields = ("text",)


@admin.register(Vote)
class VoteAdmin(admin.ModelAdmin):
	list_display = ("user", "choice", "voted_at")
	list_select_related = ("user", "choice", "choice__question")
	search_fields = ("user__username", "choice__text")
	ordering = ("-voted_at",)
