import { auth } from './utils/auth.js';

// Admin page initialization
document.addEventListener('DOMContentLoaded', () => {
    // Check if user is admin
    if (!auth.isAdmin()) {
        window.location.href = '/login.html';
        return;
    }

    initializeAdmin();
});

function initializeAdmin() {
    loadTopics();
    setupEventListeners();
    loadStats();
}

// Topics Management
async function loadTopics() {
    try {
        const response = await fetch('http://localhost:4000/api/topics', {
            headers: {
                'Authorization': `Bearer ${auth.getToken()}`
            }
        });
        const topics = await response.json();
        displayTopics(topics);
    } catch (error) {
        showError('Failed to load topics');
    }
}

function displayTopics(topics) {
    const topicsGrid = document.querySelector('.topics-grid');
    topicsGrid.innerHTML = topics.map(topic => `
        <div class="topic-card" data-id="${topic._id}">
            <div class="topic-header">
                <h3 class="topic-title">${topic.name}</h3>
                <div class="topic-actions">
                    <button class="btn-icon edit-topic" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon delete-topic" title="Delete">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
            <span class="topic-difficulty difficulty-${topic.difficulty.toLowerCase()}">
                ${topic.difficulty}
            </span>
            <p>${topic.description}</p>
            <div class="topic-stats">
                <span><i class="fas fa-users"></i> ${topic.studentCount || 0} Students</span>
                <span><i class="fas fa-chart-line"></i> ${topic.avgScore || 0}% Avg. Score</span>
            </div>
        </div>
    `).join('');
}

// Topic Form Handling
function setupEventListeners() {
    // Add Topic Button
    const addTopicBtn = document.getElementById('addTopicBtn');
    addTopicBtn.addEventListener('click', () => showTopicModal());

    // Topic Form Submission
    const topicForm = document.getElementById('topicForm');
    topicForm.addEventListener('submit', handleTopicSubmit);

    // Add Section Button
    const addSectionBtn = document.getElementById('addSectionBtn');
    addSectionBtn.addEventListener('click', addContentSection);

    // Navigation
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = e.target.getAttribute('href').substring(1);
            showSection(section);
        });
    });

    // Delete and Edit Topic Buttons
    document.querySelector('.topics-grid').addEventListener('click', (e) => {
        const topicCard = e.target.closest('.topic-card');
        if (!topicCard) return;

        if (e.target.closest('.delete-topic')) {
            handleDeleteTopic(topicCard.dataset.id);
        } else if (e.target.closest('.edit-topic')) {
            handleEditTopic(topicCard.dataset.id);
        }
    });
}

async function handleTopicSubmit(e) {
    e.preventDefault();
    const formData = {
        name: document.getElementById('topicName').value,
        description: document.getElementById('topicDescription').value,
        difficulty: document.getElementById('topicDifficulty').value,
        sections: getContentSections()
    };

    try {
        const isEditing = e.target.dataset.topicId;
        const url = isEditing 
            ? `http://localhost:4000/api/topics/${e.target.dataset.topicId}`
            : 'http://localhost:4000/api/topics';
        
        const response = await fetch(url, {
            method: isEditing ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${auth.getToken()}`
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) throw new Error('Failed to save topic');

        hideTopicModal();
        loadTopics();
        showSuccess(isEditing ? 'Topic updated successfully' : 'Topic created successfully');
    } catch (error) {
        showError(error.message);
    }
}

async function handleDeleteTopic(topicId) {
    if (!confirm('Are you sure you want to delete this topic?')) return;

    try {
        const response = await fetch(`http://localhost:4000/api/topics/${topicId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${auth.getToken()}`
            }
        });

        if (!response.ok) throw new Error('Failed to delete topic');

        loadTopics();
        showSuccess('Topic deleted successfully');
    } catch (error) {
        showError(error.message);
    }
}

async function handleEditTopic(topicId) {
    try {
        const response = await fetch(`http://localhost:4000/api/topics/${topicId}`, {
            headers: {
                'Authorization': `Bearer ${auth.getToken()}`
            }
        });
        const topic = await response.json();
        showTopicModal(topic);
    } catch (error) {
        showError('Failed to load topic details');
    }
}

// Modal Handling
function showTopicModal(topic = null) {
    const modal = document.getElementById('topicModal');
    const form = document.getElementById('topicForm');
    const title = modal.querySelector('.modal-header h3');

    if (topic) {
        title.textContent = 'Edit Topic';
        form.dataset.topicId = topic._id;
        document.getElementById('topicName').value = topic.name;
        document.getElementById('topicDescription').value = topic.description;
        document.getElementById('topicDifficulty').value = topic.difficulty;
        loadContentSections(topic.sections);
    } else {
        title.textContent = 'Add New Topic';
        form.removeAttribute('data-topic-id');
        form.reset();
        clearContentSections();
    }

    modal.classList.add('active');
}

function hideTopicModal() {
    const modal = document.getElementById('topicModal');
    modal.classList.remove('active');
}

// Content Sections Handling
function addContentSection() {
    const container = document.getElementById('contentSections');
    const section = document.createElement('div');
    section.className = 'content-section-item';
    section.innerHTML = `
        <input type="text" placeholder="Section title">
        <textarea placeholder="Section content"></textarea>
        <button type="button" class="btn btn-outline remove-section">Remove</button>
    `;

    section.querySelector('.remove-section').addEventListener('click', () => {
        section.remove();
    });

    container.appendChild(section);
}

function getContentSections() {
    const sections = [];
    document.querySelectorAll('.content-section-item').forEach(item => {
        sections.push({
            title: item.querySelector('input').value,
            content: item.querySelector('textarea').value
        });
    });
    return sections;
}

function loadContentSections(sections) {
    const container = document.getElementById('contentSections');
    container.innerHTML = '';
    sections.forEach(section => {
        const sectionElement = document.createElement('div');
        sectionElement.className = 'content-section-item';
        sectionElement.innerHTML = `
            <input type="text" value="${section.title}" placeholder="Section title">
            <textarea placeholder="Section content">${section.content}</textarea>
            <button type="button" class="btn btn-outline remove-section">Remove</button>
        `;

        sectionElement.querySelector('.remove-section').addEventListener('click', () => {
            sectionElement.remove();
        });

        container.appendChild(sectionElement);
    });
}

function clearContentSections() {
    const container = document.getElementById('contentSections');
    container.innerHTML = '';
    addContentSection(); // Add one empty section
}

// Navigation
function showSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(`${sectionId}-section`).classList.remove('hidden');

    // Update active nav link
    document.querySelectorAll('.sidebar-nav li').forEach(li => {
        li.classList.remove('active');
    });
    document.querySelector(`.sidebar-nav a[href="#${sectionId}"]`).parentElement.classList.add('active');
}

// Notifications
function showSuccess(message) {
    // Implement your success notification
    alert(message); // Replace with better UI notification
}

function showError(message) {
    // Implement your error notification
    alert(message); // Replace with better UI notification
}

// Initial load
showSection('topics');