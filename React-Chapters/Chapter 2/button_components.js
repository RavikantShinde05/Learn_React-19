// Components of React:
// Components are the small or big part of react UI which are nested with components.
// Components are Javascript functions and its name must be in "PascalCase" 

function Button() {
    return (
        <Button>Click me</Button> 
    // return is must if the logic is big then use "()"" after return, 
    // or write it after return in the same line.
)}

export default Button;
// Exporting is essential as it increases the reusability and clean, readability of code. 
// Export this button to app.jsx file to render in UI.