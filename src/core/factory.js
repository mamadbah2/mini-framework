import Button from '../components/button.js';
import Heading from '../components/h1.js';
import Div from '../components/div.js';
import Input from '../components/input.js'

const componentMap = {
    h1: Heading,
    div: Div,
    input: Input,
    button: Button,
    // Any other useful component we want...
}

export const generateComponent = (type, props) => {
    const ComponentClass = componentMap[type];

    if (!ComponentClass) {
        throw new Error(`ERROR -> Unknow Component: ${type}`);
    }

    return new ComponentClass(props);
}