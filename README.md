# Patronova

Patronova is a community support app where people can post bills they need help with, and others can support them by paying or contributing.

## Features

- Create an account and set up your profile
- Post bills with images and description
- Browse and search bills posted by others
- Reserve a bill and upload payment proof
- Bill owner can confirm or reject the payment
- Follow other users and accept follow requests
- Chat with other users
- Like, comment, and report posts
- Private account option
- Notifications for follows, likes, comments, and payments

## Tech Stack

- Frontend: React
- Backend: Supabase
- Database: PostgreSQL
- Authentication: Supabase Auth
- Storage: Supabase Storage

## Security

- Row Level Security (RLS) enabled on all tables
- Payment proofs and chat images are stored in private buckets
- File size and file type restrictions on uploads
- Admin access is verified in the database

## About

Patronova is built to connect people who need support with people who are willing to help.
