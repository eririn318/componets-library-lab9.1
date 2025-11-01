// types/index.ts
export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    avatarUrl?: string;
  }
   
  export interface UserProfileCardProps {
    user: User;
    showEmail?: boolean;
    showRole?: boolean;
    onEdit?: (userId: string) => void;
    children?: React.ReactNode;
  }



 
    function UserProfileCard({user,showEmail,showRole,onEdit,children}:UserProfileCardProps) {
        return (
          <>
            <div  className="w-full text-gray-500 grid grid-cols-2 gap-4 mt-4 pr-15">
             <img className="w-30 h-30 pl-8 pb-7" src={user.avatarUrl} />
             <div className="grid grid-rows-3">
             <p>{user.name}</p>
             {/* //if showEmail is true, show email, if not do not show */}
             {showEmail && <p> {user.email}</p>}
             {showRole && <p> {user.role}</p>}
             </div>
             </div>
            {onEdit && 
            (
            <button className="bg-blue-500 w-full rounded-sm" onClick={() => onEdit(user.id)}>Edit button</button>
            
            )}
            <div className="mt-5 text-sm">
            {children}
            </div>
            </>
            
        )
    }

    export default UserProfileCard