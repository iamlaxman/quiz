QUESTION IMAGES FOLDER
======================

Place question images for Round 2 (Visual Round) in this folder.

Naming Convention:
- 01.jpg for Question 1
- 02.jpg for Question 2
- 03.jpg for Question 3
- ...
- 16.jpg for Question 16

Total: 16 images required

Currently using logo.png as demo images.
To use actual question images, update the img.src in round2.html:
  From: img.src = 'images/logo.png';
  To:   img.src = 'images/question/' + imageNumber + '.jpg';
