import { useEffect, useState } from "react";

interface Job {
    id: string;
    company: string;
    title: string;
    pay: string;
    status: 'applied' | 'phone screen' | 'interview' | 'offer' | 'rejected';
    url: string;
    notes: string;
}

const List = () => {
    const [list, setList] = useState<Job[]>([]);

    useEffect(() => {
        const fetchJobs = async () => {
            fetch('/api/jobs')
                .then((r) => r.json())
                .then(data => setList(data))
                .catch((err) => console.error(err));
        }
        fetchJobs();
    }, [])

    const jobList = () => {
        return list.map((job) => (
            <li key={job.id}>{job.company}</li>
        ))
    }

    return (
        <>
            <ul>
                {list ? jobList() : 'Loading...'}
            </ul>
        </>
    )
}

export default List;