# Topics in Mathematical Biology (MATH34041): Networks in Biology

These are the notes, seminar notebooks and problem sheets for Part II of **Topics in Mathematical Biology**. Part II is about network science and how it is used to model biological systems, from protein interactions and metabolism to the brain. You learn the mathematics of networks and use Python to analyse real biological networks.

## How to use this book

- **Work in Google Colab.** Every notebook page starts with an **Open in Colab** button, so there is nothing to install.
- **New to Python?** Start with [Chapter 0](content/notebooks/Chapter0/Chapter0Intro.md). No Python experience is assumed.
- **Lecture slides:** [TMB lecture slides](https://jjcrofts77.github.io/TMBSlides/index.html). The last slide of each lecture says which problem-sheet questions and notebook to try.
- **Light and dark mode:** use the half-filled circle button at the top right of the page.

## Contents

### Chapter 0: Network analysis in Python

- [0.1 Basics in Python](content/notebooks/Chapter0/PythonBasics.ipynb)
- [0.2 Introduction to the NumPy and Matplotlib libraries](content/notebooks/Chapter0/NumpyAndMatplotlib.ipynb)
- [0.3 Introduction to the NetworkX package](content/notebooks/Chapter0/PythonNetworkX.ipynb)
- [0.4 Python network example](content/notebooks/Chapter0/PythonNetworkExample.ipynb)

### Chapter 1: Introduction and basic concepts

- [1.1 What are networks?](content/notebooks/Chapter1/Network.ipynb)
- [1.2 Basic statistics](content/notebooks/Chapter1/BasicStats.ipynb)
- [1.3 Traversing a network: walks and paths](content/notebooks/Chapter1/BSWalksAndPaths.ipynb)
- [1.4 Network clustering](content/notebooks/Chapter1/BSNetworkClustering.ipynb)
- [1.5 Spectral properties of networks](content/notebooks/Chapter1/SpectralProperties.ipynb)
- [1.6 Further reading](content/notebooks/Chapter1/FurtherReading.ipynb)

### Chapter 2: Network models

- [2.1 Random graphs](content/notebooks/Chapter2/RandomGraphs.ipynb)
- [2.2 Small worlds](content/notebooks/Chapter2/SmallWorlds.ipynb)
- [2.3 Modelling network growth](content/notebooks/Chapter2/NetworkGrowth.ipynb)
- [2.4 Further reading](content/notebooks/Chapter2/FurtherReading.ipynb)

### Chapter 3: Additional summary statistics and useful concepts

- [3.1 Centrality measures](content/notebooks/Chapter3/CentralityMeasures.ipynb)
- [3.2 Community detection](content/notebooks/Chapter3/CommunityDetection.ipynb)
- [3.3 Further reading](content/notebooks/Chapter3/FurtherReading.ipynb)

### Chapter 4: Complex networks in biology

- [4.1 Network neuroscience](content/notebooks/Chapter4/NetworkNeuro.ipynb)
- [4.2 Molecular networks](content/notebooks/Chapter4/MolecularNetworks.ipynb)
- [4.3 Disease networks](content/notebooks/Chapter4/DiseaseNetworks.ipynb)

## Problem sheets

Each sheet mixes pen-and-paper questions with Python questions. Run the first code cell before anything else: it loads the libraries the sheet uses.

- [Problem Sheet 1: Introduction to networks](content/ProblemSheets/ProblemSheet1.ipynb)
- [Problem Sheet 2: The mathematics of networks](content/ProblemSheets/ProblemSheet2.ipynb)
- [Problem Sheet 3: Basic network measures](content/ProblemSheets/ProblemSheet3.ipynb)
- [Problem Sheet 4: Network models](content/ProblemSheets/ProblemSheet4.ipynb)
- [Problem Sheet 5: Revealing network structure: centrality and modularity](content/ProblemSheets/ProblemSheet5.ipynb)
- [Problem Sheet 6: The graph Laplacian and PageRank](content/ProblemSheets/ProblemSheet6.ipynb)

## Coursework

- [Coursework assessment and specification](content/coursework/CourseworkTemplate.ipynb)

## References

1. E. Estrada, *The Structure of Complex Networks: Theory and Applications* (2012).
2. M. Newman, *Networks: An Introduction* (2010).
3. M. Buchanan et al. (eds), *Networks in Cell Biology* (2010).
4. D. Zinoviev, *Complex Network Analysis in Python: Recognize, Construct, Visualize, Analyze, Interpret* (2018).

## Videos

- Steven Strogatz, [how things tend to sync up (YouTube)](https://www.youtube.com/watch?v=aSNrKS-sCE0)
- K. Jarrod Millman, [complex network analysis with NetworkX (YouTube)](https://www.youtube.com/watch?v=ezL7j4nSXpQ)

## Popular reading

- D. Watts, *Six Degrees: The Science of a Connected Age* (2003).
