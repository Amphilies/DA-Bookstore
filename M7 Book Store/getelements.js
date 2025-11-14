function getAllAboutBook(bookIndex, fixedNumber) {
    return `
        <div class="container-book-main">
            <div class="container-book-name inner-padding">
                <h2>${books[bookIndex].name}</h2>
            </div>

            <div class="seperator"></div>

            <div class="container-book-image">
                <img class="book-image" src="./img/Book.png" alt="">
            </div>

            <div class="seperator"></div>

            <div class=" inner-padding">
                <div class="container-price-like">
                    <h2>${fixedNumber + " €"}</h2>
                    <div class="container-like">
                        <p>${books[bookIndex].likes}</p>
                        <img src="" alt=""> ♥
                    </div>
                </div>
                <table class="container-book-information">
                    <tr>
                        <td class="font-fat container-table-key">Author</td>
                        <td>: ${books[bookIndex].author}</td>
                    </tr>
                    <tr>
                        <td class="font-fat">Erscheinungsjahr</td>
                        <td>: ${books[bookIndex].publishedYear}</td>
                    </tr>
                    <tr>
                        <td class="font-fat">Genre</td>
                        <td>: ${books[bookIndex].genre}</td>
                    </tr>
                </table>
            </div>

            <div class="seperator"></div>

            <div class="inner-padding">
                <h3>Kommentare:</h3>
                <table>

                    ${renderComments(bookIndex)}
                    
                </table>

                <div class="container-comment">
                    <div class="container-comment-input">
                        <input class="comment-input" placeholder="Schreibe ein Kommentar ..." type="text" id="inputComment">
                    </div>
                    <img onclick="addComment()" class="icon-comment-send" src="./img/icon send.png" alt="">
                </div>
            </div>
        </div>
      `
}

function getBookComments(bookIndex, commentIndex) {
    return `
        <tr class""> 
            <td class="container-table-key">${books[bookIndex].comments[commentIndex].name}</td>
            <td>: ${books[bookIndex].comments[commentIndex].comment}</td>
        </tr>
    `
}