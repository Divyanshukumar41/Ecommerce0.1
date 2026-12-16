
import { Filter } from '@mui/icons-material'
import React, { useState } from 'react'
const Input = () => {
    const [input, setInupt] = useState({ userName: "", email: "", age: "", mobile: "" })
    const [error, setError] = useState({ userName: "", email: "", age: "", mobile: "" })
    const [data, setData] = useState({ users: [], projectName: "", quantity: 0 })
    const [addMore, setAddMore] = useState([{ userName: "", email: "", age: "", mobile: "" }])
    const handleChange = (e) => {
        const { name, value } = e.target
        setError((prev) => ({
            ...prev,
            [name]: value.trim() ? "" : `${name} is required`
        }));
        setInupt({ ...input, [name]: value })
    }
    console.log(error)
    const handleSubmit = () => {
        // const newError = {}
        // if (!input.userName) {
        //     newError.userName = "userName is required"
        // }
        // if (!input.email) {
        //     newError.email = "email is required"
        // }
        // if (!input.age) {
        //     newError.age = "age is required"
        // }
        // if (!input.mobile) {
        //     newError.mobile = "mobile is required"
        // }
        // setError(newError)
        setData({ users: [...data.users, input], projectName: input.projectName, quantity: input.quantity })
    }
    console.log(error)
    const handleAddMore = () => {
        setAddMore([...addMore, { userName: "", email: "", age: "", mobile: "" }])
    }
    const handleDelete = (i) => {
        const deleted = addMore.filter((res, index) => index != i)
        setAddMore(deleted)
    }
    return (
        <>

            <div className="min-h-screen bg-slate-100 px-4 py-10">
                <div className="mx-auto max-w-6xl">

                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-slate-800">
                            User Management
                        </h1>
                        <p className="mt-2 text-sm text-slate-500">
                            Add, manage and organize your project users.
                        </p>
                    </div>

                    {/* Main Card */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">

                        {/* Section Header */}
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-semibold text-slate-800">
                                    User Information
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Enter user details below.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleAddMore}
                                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                + Add More
                            </button>
                        </div>

                        {/* Dynamic User Forms */}
                        <div className="space-y-5">
                            {addMore.map((res, index) => (
                                <div
                                    key={index}
                                    className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                                >
                                    <div className="mb-4 flex items-center justify-between">
                                        <h3 className="font-semibold text-slate-700">
                                            User {index + 1}
                                        </h3>

                                        <button
                                            type="button"
                                            disabled={addMore.length === 1}
                                            onClick={() => handleDelete(index)}
                                            className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Delete
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                        <input
                                            type="text"
                                            name="userName"
                                            onChange={handleChange}
                                            placeholder="User Name"
                                            className="form-input"
                                        />
                                        {error.userName && <span className='text-red-600'>{error.userName}</span>}
                                        <input
                                            type="email"
                                            name="email"
                                            onChange={handleChange}
                                            placeholder="Email Address"
                                            className="form-input"
                                        />
                                        {error.email && <span className='text-red-600'>{error.email}</span>}
                                        <input
                                            type="text"
                                            name="age"
                                            onChange={handleChange}
                                            placeholder="Age"
                                            className="form-input"
                                        />
                                        {error.age && <span className='text-red-600'>{error.age}</span>}
                                        <input
                                            type="text"
                                            name="mobile"
                                            onChange={handleChange}
                                            placeholder="Mobile Number"
                                            className="form-input"
                                        />
                                        {error.mobile && <span className='text-red-600'>{error.mobile}</span>}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Project Information */}
                        <div className="mt-8 border-t border-slate-200 pt-6">
                            <h2 className="mb-5 text-xl font-semibold text-slate-800">
                                Project Information
                            </h2>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <input
                                    type="text"
                                    name="projectName"
                                    onChange={handleChange}
                                    placeholder="Project Name"
                                    className="form-input"
                                />

                                <input
                                    type="number"
                                    name="quantity"
                                    onChange={handleChange}
                                    placeholder="Quantity"
                                    className="form-input"
                                />
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="mt-7 flex justify-end">
                            <button
                                type="button"
                                disabled={data.users.length === 5 || addMore.length === 5}
                                onClick={handleSubmit}
                                className="rounded-lg bg-indigo-600 px-8 py-3 font-semibold text-white shadow-md transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Submit Details →
                            </button>
                        </div>
                    </div>

                    {/* User Table */}
                    <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                        <div className="border-b border-slate-200 px-6 py-5">
                            <h2 className="text-xl font-bold text-slate-800">
                                Submitted Users
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Total Users: {data?.users?.length || 0}
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[650px] text-left">
                                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                                    <tr>
                                        <th className="px-6 py-4">#</th>
                                        <th className="px-6 py-4">User Name</th>
                                        <th className="px-6 py-4">Email</th>
                                        <th className="px-6 py-4">Age</th>
                                        <th className="px-6 py-4">Mobile</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {data?.users?.map((res, index) => (
                                        <tr
                                            key={index}
                                            className="transition hover:bg-indigo-50/50"
                                        >
                                            <td className="px-6 py-4 text-sm text-slate-500">
                                                {index + 1}
                                            </td>
                                            <td className="px-6 py-4 font-medium text-slate-800">
                                                {res.userName}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">
                                                {res.email}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">
                                                {res.age}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">
                                                {res.mobile}
                                            </td>
                                        </tr>
                                    ))}

                                    {data?.users?.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan="5"
                                                className="px-6 py-10 text-center text-sm text-slate-400"
                                            >
                                                No users added yet.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>

        </>

    )
}

export default Input