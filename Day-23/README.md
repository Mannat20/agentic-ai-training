# Day 23 - DelegatAI: ElevenLabs Outbound Calls & Status Dashboard

**Training Program:** Agentic AI Training
**Organization:** Auribises Technologies
**Day:** 23

## Overview

Today's session focused on integrating **ElevenLabs Conversational AI** into DelegatAI to make automated outbound calls and track their execution status.

We created a separate caller agent module, connected it with MongoDB and Streamlit, and developed a dashboard to monitor call progress.

## Key Topics Covered

- Centralized database configuration using `DB_NAME = 'delegate_ai'`.
- MongoDB database and collection references in `database.py`.
- Updated GenAI function tools to extract contact names with task details.
- Created `calleragent.py` for outbound calling and status tracking.
- Integrated ElevenLabs Outbound Call API with Twilio.
- Stored `conversation_id` in MongoDB for tracking calls.
- Developed call execution and dashboard interfaces using Streamlit.
- Retrieved call status and duration through the ElevenLabs Conversation API.

## Technologies Used

- Python
- Streamlit
- MongoDB and PyMongo
- ElevenLabs Conversational AI
- Twilio
- GenAI Function Calling
- Requests API

## Learning Outcomes

- Understood how AI agents can initiate automated phone calls.
- Learned to connect contact information with pending tasks.
- Understood how conversation IDs help track call execution.
- Implemented API-based status fetching and database updates.
- Learned to display task and call metrics through a dashboard.

## Key Takeaway

DelegatAI evolved into a voice-enabled task delegation system that can save tasks, initiate AI-powered outbound calls, and monitor call statuses through a centralized dashboard.
