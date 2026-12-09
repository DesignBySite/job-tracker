import { useId, useState } from "react";

interface FormValues {
    company: string;
    title: string;
    pay: string;
    status: 'applied' | 'phone screen' | 'interview' | 'offer' | 'rejected';
    url: string;
    notes: string;
}

const Form = () => {

    const [form, setForm] = useState<FormValues>({
        company: '',
        title: '',
        pay: '',
        status: 'applied',
        url: '',
        notes: '',
    });

    const companyID = useId();
    const titleID = useId();
    const payID = useId();
    const statusID = useId();
    const urlID = useId();
    const notesID = useId();

    const changeHandler = (field: keyof FormValues) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
    };

    const handleSubmit = (e: { preventDefault: () => void; }) => {
        e.preventDefault();

        fetch('/api/jobs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor={companyID}>Company</label>
                <input type='text' id={companyID} name="company" value={form.company} onChange={changeHandler('company')} />
            </div>
            <div>
                <label htmlFor={titleID}>Title</label>
                <input type='text' id={titleID} name="title" value={form.title} onChange={changeHandler('title')} />
            </div>
            <div>
                <label htmlFor={payID}>Pay</label>
                <input type='text' id={payID} name="pay" value={form.pay} onChange={changeHandler('pay')} />
            </div>
            <div>
                <label htmlFor={statusID}>Status</label>
                <input type='text' id={statusID} name="status" value={form.status} onChange={changeHandler('status')} />
                {/*create options to select instead of text*/}
            </div>
            <div>
                <label htmlFor={urlID}>URL</label>
                <input type='text' id={urlID} name="url" value={form.url} onChange={changeHandler('url')} />
            </div>
            <div>
                <label htmlFor={notesID}>Notes</label>
                <input type='text' id={notesID} name="notes" value={form.notes} onChange={changeHandler('notes')} />
            </div>
            <button type="submit">Submit</button>
        </form>

    )
}

export default Form;