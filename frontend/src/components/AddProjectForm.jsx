import React, {useState} from 'react';

const AddProjectForm = ({ addProject }) => {
    const [proojectName, setProjectName] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        if(projectName) {
            addProject(projectName);
            setProjedtName('');
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Enter project name"
                />
            <button type="submit">Add project</button>
        </form>
    );
};

export default AddProjectForm;