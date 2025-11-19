// Task 1
let starWarsMoviesShelf = [
    ["The Phantom Menace", "Attack Of The Clones", "Revenge Of The Sith"],
    ["A New Hope", "The Empire Strikes Back", "Return Of The Jedi"],
    ["The Force Awakens", "The Last Jedi", "The Rise Of Skywalker"]
];

// Task 2
console.log(starWarsMoviesShelf[0]);
console.log(starWarsMoviesShelf[1]);
console.log(starWarsMoviesShelf[2]);

// Task 3
for (let row = 0; row < starWarsMoviesShelf.length; row++) {
    for (let item = 0; item < starWarsMoviesShelf.length; item++) {
        console.log(starWarsMoviesShelf[row][item]);
    };
};

// Task 4

for (let row = 0; row < starWarsMoviesShelf.length; row++) {
    for (let item = 0; item < starWarsMoviesShelf.length; item++) {
        if (row == 1) {
            console.log(starWarsMoviesShelf[row][item]);
        };
    };
};