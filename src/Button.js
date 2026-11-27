import PropTypes from 'prop-types'
export function Button({text, name = ''}){
    return <button onClick={function (){console.log('clic hola mundo')}}>
        {text} - {name}
    </button>
}

Button.propTypes = {
    text: PropTypes.string.isRequired
}

Button.defaultProps = {
     name:  'some user'
 }