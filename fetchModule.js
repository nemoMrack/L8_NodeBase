async function loadUsers() {
    let result = { data: [], isLoading: true, error: null };
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Не удалось загрузить данные');
        
        const users = await response.json();
        result.data = users; 
    } catch (err) {
        result.error = err.message; 
    } finally {
        result.isLoading = false; 
    }
    
    return result;
}

module.exports = { loadUsers };