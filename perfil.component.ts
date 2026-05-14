// ...existing code...
next(response) {
    if (response && response.body) {
        const { body } = response;
        // ...existing code...
    } else {
        console.error('Response or response body is null');
    }
}
// ...existing code...
