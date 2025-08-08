export default function Schedule() {
    return (
        <>
            <table className="table table-bordered text-center align-middle fs-6 fw-light">
                <thead className="table-dark">
                    <tr className="table-secondary">
                        <th scope="col"></th>
                        <th scope="col">8:00</th>
                        <th scope="col">9:00</th>
                        <th scope="col">10:00</th>
                        <th scope="col">11:00</th>
                        <th scope="col">12:00</th>
                        <th scope="col">13:00</th>
                        <th scope="col">14:00</th>
                        <th scope="col">15:00</th>
                        <th scope="col">16:00</th>
                        <th scope="col">17:00</th>
                        <th scope="col">18:00</th>
                        <th scope="col">19:00</th>
                        <th scope="col">20:00</th>
                        <th scope="col">21:00</th>
                    </tr>
                </thead>
                <tbody className="text-start">
					<tr>
                    	<th scope="row">Mon</th>
                    	<td colSpan={3} className="bg-secondary">
						</td>
					</tr>
					<tr>
                    	<th scope="row">Tue</th>
					</tr>
					<tr>
                    	<th scope="row">Wed</th>
					</tr>
					<tr>
                    	<th scope="row">Thu</th>
					</tr>
					<tr>
                    	<th scope="row">Fri</th>
					</tr>
					<tr>
                    	<th scope="row">Sat</th>
					</tr>
					<tr>
                    	<th scope="row">Sun</th>
					</tr>
                </tbody>
            </table>
        </>
    );
}
