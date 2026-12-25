# ALGORIX: Data Structures & Algorithms Visualizer

ALGORIX is a web application that helps students learn Data Structures and Algorithms by watching them work step by step.

**Developed by:** Abdul Wahab · University of Layyah

## Features

- Guest mode, or register and login with email or phone
- Dashboard with progress and activity history
- Play, Pause, Next, Previous and Reset controls
- Live time and space complexity
- Learning Guide that explains why each step happens
- Explanations in English or Hinglish
- Black, silver and crimson animated design

## Modules

| # | Module | Operations |
|---|--------|------------|
| 1 | Arrays / Lists | Create, insert, append, delete, update, search, display |
| 2 | Linear Search | Step-by-step search |
| 3 | Sorting | Bubble, Selection, Insertion, Merge |
| 4 | Linked Lists | Singly, doubly, circular |
| 5 | Stack | Push, pop, peek, display |
| 6 | Queue | Linear, circular, linked list, priority |
| 7 | Trees | Root, leaves, height, levels |
| 8 | Tree Traversals | Preorder, inorder, postorder |
| 9 | Binary Search Tree | Insert, search |
| 10 | AVL Tree | Insert with LL, RR, LR, RL rotations |
| 11 | Graphs | Directed, undirected, weighted, unweighted |
| 12 | Graph Algorithms | Kruskal, Dijkstra |
| 13 | Recursion | Factorial |

## Technologies

HTML5, CSS3, JavaScript, SVG, PHP (PDO), MySQL and XAMPP. No external libraries or frameworks.

## Installation

1. Download or clone this repository into `C:\xampp\htdocs\ALGORIX`.
2. Start **Apache** and **MySQL** in XAMPP.
3. Open `http://localhost/phpmyadmin`, choose **Import**, select `database/database.sql` and click **Go**.
4. If your MySQL has a password, add it in `config/database.php`.
5. Open `http://localhost/ALGORIX/`.

## Folder Structure

```
ALGORIX/
├── index.php, login.php, logout.php
├── dashboard.php, module.php
├── complexity.php, about.php
├── api/log.php
├── config/database.php
├── includes/app.php
├── assets/
│   ├── css/style.css
│   ├── js/app.js, guide.js
│   └── images/university-logo.png
└── database/database.sql
```

## Database

Database `algorix_db` has two tables: `users` (accounts with hashed passwords) and `execution_history` (each user's activity).

## Note

GitHub stores the source code only. To run the project you need a PHP and MySQL server such as XAMPP.
