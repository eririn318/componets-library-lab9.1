// types/index.ts
export type AlertType = 'success' | 'error' | 'warning' | 'info';
 
export interface AlertBoxProps {
  type: AlertType;
  message: string;
  onClose?: () => void; 
  //onClose is not method(it can be any name) and does clean up alert
  //default onClose does nothing
  children?: React.ReactNode;
}

const alertStyles = {
    success: 'bg-green-100 border-green-500 text-green-700',
    error: 'bg-red-100 border-red-500 text-red-700',
    warning: 'bg-yellow-100 border-yellow-5 text-yellow-700',
    info: 'bg-blue-100 border-blue-500 text-blue-700'
};

function AlertBox({type, message, onClose, children}:AlertBoxProps ){
    return (
        <div className={`${alertStyles[type]}`}>
            {/* //alertStyles is CSS */}
            <p>{message}</p>
            <button onClick={onClose}></button>  
            {children}
            {/* //anything you have in AlertBox beside from interface in App,tsx, it will display-It can be anything<p>,<h2>,etc */}
        </div>
        )
      
}

export default AlertBox;