export default function Pagination( {page, setPage, total_pages} ) {

    let pages = [];

    for(let i = page; i <= Math.min(page + 5, total_pages); i++) {
        pages.push(i)
    }

    return (
        <nav aria-label="Page navigation example">
            <ul className="pagination">
                <li className={`page-item ${page <= 1 ? 'disabled' : ''}`}><button className="page-link" onClick={() => {
                    setPage(1)
                }} >First Page</button></li>
                <li className={`page-item ${page <= 1 ? 'disabled' : ''}`}><button className="page-link" onClick={() => {
                    setPage( page > 1 ? page - 1 : page)
                }} >Prev</button></li>
                {pages.map((i) => (
                    <li className={`page-item ${i == page ? 'active' : ''}`} onClick={() => {setPage(i)}}><button className="page-link">{i}</button></li>
                ))
                }
                <li className={`page-item ${page >= total_pages ? 'disabled' : ''}`}><button className="page-link" onClick={() => {
                    setPage( page < total_pages ? page + 1 : page)
                }} >Next</button></li>
                <li className={`page-item ${page >= total_pages ? 'disabled' : ''}`}><button className="page-link" onClick={() => {
                    setPage(total_pages)
                }} >Last Page</button></li>
            </ul>
        </nav>
    )
}