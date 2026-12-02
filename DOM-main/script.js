// const wrapper = document.getElementById('wrapper');
// console.log(wrapper);

// let books = document.getElementsByClassName('name');
// console.log(books);

// const liTag = document.getElementsByTagName('li');
// console.log(liTag);

// const pageBanner = document.querySelector('#page-banner');
// console.log(pageBanner);

// const ulTag = document.querySelector('ul');
// console.log(ulTag);

// const deleteTag = document.querySelectorAll('.delete');
// console.log(deleteTag);

const ulTag = document.querySelector('#book-list ul');

ulTag.addEventListener("click", (event) => {
    if (event.target.className === "delete") {
        event.target.parentElement.remove();
    }
});


const addForm = document.getElementById('add-book');
addForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const title = addForm.book.value.trim();
    if (title === '') return;

    // const li = document.createElement('li');
    // const nameSpan = document.createElement('span');
    // const deleteSpan = document.createElement('span');

    // nameSpan.className = 'name';
    // nameSpan.textContent = title;
    // deleteSpan.className = 'delete';
    // deleteSpan.textContent = 'delete';

    // li.appendChild(nameSpan);
    // li.appendChild(deleteSpan);
    // ulTag.appendChild(li);

    ulTag.innerHTML += `
        <li>
            <span class="name">${title}</span>
            <span class="delete">delete</span>
        </li>
    `;


    // ulTag.insertAdjacentHTML('beforeend', `
    // <li>
    //     <span class="name">${title}</span>
    //     <span class="delete">delete</span>
    // </li>
    // `);
    // ulTag.lastElementChild.querySelector('.name').textContent = title;


    addForm.reset();
});



const searchForm = document.getElementById('search-books');
const searchInput = searchForm.search;

searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
});

searchInput.addEventListener('input', () => {
    const term = searchInput.value.toLowerCase();

    for (const li of ulTag.children) {
        const title = li.querySelector('.name').textContent.toLowerCase();
        li.style.display = title.includes(term) ? '' : 'none';
    }
});