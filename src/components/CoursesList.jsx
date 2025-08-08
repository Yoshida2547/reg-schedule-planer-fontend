import CourseCard from "./CourseCard"

export default function CourseList( {courses} ) {
    return (
        <ul className="list-group">
            {courses.map((course) => 
                    <CourseCard course={course}/>
                )
            }
        </ul>
    )
}