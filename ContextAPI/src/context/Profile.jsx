import React, {useContext} from 'react'
import UserContext from './userContext'

function Profile() {
    const user = UserContext
  if(!user) return <div>Please Login</div>;
  return (
    <div>
        Welcome ${user.username}
    </div>
  )

}

export default Profile
