import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

import CourseList from "../components/CoursesList";
import Pagination from "../components/Pagination";

export default function Course() {

    const [page, setPage] = useState(1);

    const [courses, setCourses] = useState([]);

    const [total, setTotal] = useState(0);
    const [total_pages, setTotalPages] = useState(0);

    const [course_id, setCourse_ID] = useState('');
    const [course_name, setCourse_Name] = useState('');

    const fetch_data = () => {
        const url = `http://localhost:3000/courses?page=${page}${course_id != '' ? `&course_id=${course_id}` : ''}${course_name != '' ? `&course_name=${course_name.replace(' ', '+')}` : ''}`;

        console.log(url)

        axios.get(url).then((res) => {

            console.log(res.data)

            setTotal(res.data.total)
            setCourses(res.data.data)
            setTotalPages(res.data.totalPages)
            setPage(res.data.page)
        })
        .catch((err) => {
            console.log(err);
        })
    }

    useEffect(fetch_data, [page])

    return (
        <div className="container px-5 mt-5">
            <h1>Find Course</h1>
            <div className="d-flex gap-3 mb-3">
                <div>
                    <label className="form-label">Course ID</label>
                    <input className="form-control" type="text" onChange={(e) => setCourse_ID(e.target.value)}/>
                </div>
                <div>
                    <label className="form-label">Course Name</label>
                    <input className="form-control" type="text" onChange={(e) => setCourse_Name(e.target.value)}/>
                </div>
            </div>
            <button className="btn btn-primary" onClick={() => {
                if(page != 1) {
                    setPage(1);
                } else {
                    fetch_data();
                }
            }}>Search</button>
            <div className="d-flex justify-content-between my-3">
                <p>{total} ({total_pages}/{page}) total</p>
                <Pagination page={page} setPage={setPage} total_pages={total_pages}/>
            </div>
            <CourseList courses={courses} />
            <div className="d-flex justify-content-end my-3">
                <Pagination page={page} setPage={setPage} total_pages={total_pages}/>
            </div>
        </div>
    )
}