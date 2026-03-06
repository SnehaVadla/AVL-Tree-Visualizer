# **AVL Tree:**



#### Introduction:



An AVL Tree is a self-balancing Binary Search Tree (BST). It was invented by Georgy Adelson-Velsky and Evgenii Landis in 1962. The name AVL comes from the first letters of their surnames. 



In an AVL tree, the height difference between the left and right subtrees of any node is at most 1. This property ensures that the tree remains balanced, which allows operations like search, insertion, and deletion to run efficiently.





#### Properties of AVL Tree:



1.It is a Binary Search Tree.



2.For every node: Balance Factor = Height(Left Subtree) − Height(Right Subtree)



3.The balance factor must be −1, 0, or +1.



4.If the balance factor becomes less than −1 or greater than +1, the tree becomes unbalanced and must be rebalanced using rotations.





#### Why AVL Trees are Needed



In a normal Binary Search Tree, inserting nodes in sorted order can make the tree skewed, resulting in poor performance.



Example of skewed BST:



10

&nbsp; \\

&nbsp;  20

&nbsp;    \\

&nbsp;     30

&nbsp;       \\

&nbsp;        40



The time complexity becomes O(n) instead of O(log n).



AVL trees prevent this problem by automatically balancing the tree.



#### Rotations in AVL Tree



To maintain balance, AVL trees use rotations.



##### 1\. Left Rotation (LL Rotation)



Occurs when a node is inserted into the left subtree of the left child.



Example:



Before rotation:



&nbsp;   30

&nbsp;  /

&nbsp; 20

&nbsp;/

10



After rotation:



&nbsp;  20

&nbsp; /  \\

10   30



##### 2\. Right Rotation (RR Rotation)



Occurs when a node is inserted into the right subtree of the right child.



Example:



Before rotation:



10

&nbsp; \\

&nbsp;  20

&nbsp;    \\

&nbsp;     30



After rotation:



&nbsp;  20

&nbsp; /  \\

10   30



##### 3\. Left-Right Rotation (LR Rotation)



Occurs when a node is inserted into the right subtree of the left child.



Steps:



* Left rotate the left child



* Right rotate the node



##### 4\. Right-Left Rotation (RL Rotation)



Occurs when a node is inserted into the left subtree of the right child.



Steps:



* Right rotate the right child



* Left rotate the node



#### Operations in AVL Tree



**1. Insertion**



* Insert the node like a BST.



* Update the height of nodes.



* Calculate the balance factor.



* If the node becomes unbalanced, apply the appropriate rotation.



Time Complexity: O(log n)



**2. Deletion**



* Delete the node as in a BST.



* Update the height.



* Check the balance factor.



* Perform rotations if necessary.



Time Complexity: O(log n)



**3. Searching**



Searching works exactly like a Binary Search Tree.



Time Complexity: O(log n)



#### Advantages of AVL Tree



1. Always maintains balanced height.
   
2. Search operations are very fast.
   
3. Guaranteed O(log n) time complexity.
   
4. Prevents worst-case performance of BST.



#### Disadvantages of AVL Tree



1. Insertion and deletion are more complex due to rotations.
   
2. Requires extra memory to store height or balance factor.
   
3. Slightly slower insertion compared to simple BST.



#### Applications of AVL Trees



1. AVL trees are used in many applications such as:
   
2. Database indexing
   
3. Memory management systems
   
4. File systems
   
5. Searching and sorting operations



