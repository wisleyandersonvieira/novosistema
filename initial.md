# Requirements
## Summary
A simple name registration application with a welcome page containing an "Access Here" button that redirects to a registration form. Users can register their names and view all registered names in a list format.

## Entities
- Name
  - fields: id:number, name:string, created_at:timestamp
  - relations: none

## Use cases
- Welcome and Name Registration
  1) User sees welcome page with "Acesse Aqui" button
  2) User clicks button to navigate to registration page
  3) User enters name in form and submits
  4) User sees list of all registered names
  5) User can navigate back to welcome page

## Plan
### Welcome and Name Registration
1. [x] Create database table for names with sample data
2. [x] Build welcome page with "Acesse Aqui" button
3. [x] Create registration form page with name input
4. [x] Implement navigation between pages
5. [x] Display list of all registered names
6. [x] Add form submission functionality to save names
