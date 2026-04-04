# FinTrack — Finance Dashboard UI

## Setup Instructions
1. Clone or download the repository
2. Open `index.html` directly in any browser
3. No installation or build step required — it's plain HTML/CSS/JS

## Overview
FinTrack is a responsive finance dashboard built with vanilla JavaScript, 
Bootstrap 5, and Chart.js.

## Features Implemented

### Core Requirements
- **Dashboard Overview** — Summary cards (Total Income, Expenses, Balance), 
  Balance Trend line chart, Spending Breakdown doughnut chart, 
  Monthly Comparison bar chart, Quick Stats, Recent Transactions
- **Transactions Section** — Full transaction list with search, 
  filter by type/category, sort by date/amount
- **Role-Based UI** — Admin can add/edit/delete transactions; 
  Viewer gets read-only mode. Switch via dropdown.
- **Insights Section** — Top spending category, largest expense, 
  savings rate, most active month, smart observations, 
  category-wise bar chart, monthly income vs expense trend
- **State Management** — All state managed in vanilla JS; 
  transactions, filters, and role handled cleanly

### Optional Enhancements Completed
- ✅ Dark Mode (toggle button, persisted via localStorage)
- ✅ Data Persistence (localStorage for transactions and role)
- ✅ Responsive Design (desktop, tablet, mobile with hamburger menu)
- ✅ Empty/no-data states handled gracefully

## Tech Stack
- HTML5, CSS3, Vanilla JavaScript
- Bootstrap 5.3
- Chart.js
- Bootstrap Icons + Font Awesome