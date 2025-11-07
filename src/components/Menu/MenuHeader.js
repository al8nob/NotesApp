import React from 'react'
import { Avatar } from 'primereact/avatar';
import { Skeleton } from 'primereact/skeleton';
import { useSelector } from 'react-redux';

const MenuHeader = () => {
    const { user, status } = useSelector(state => state.auth)
    return (
        <div className="flex align-items-center gap-2">
            {user ?
                status === "loading" ? (
                    <>
                        <Skeleton shape="circle" size="2rem" className="mr-2"></Skeleton>
                        <Skeleton width="6rem"></Skeleton>
                    </>
                ) : (
                    <>
                        <Avatar
                            style={{ backgroundColor: '#0c436dff', color: '#ffffff' }}
                            label={user.firstName.slice(0, 1).toUpperCase()}
                            shape="circle"
                        />
                        <span className="headerText">{user.firstName.slice(0, 1).toUpperCase()}. {user.lastName}</span>
                    </>
                )
                : (
                    <>
                        <Avatar
                            style={{ backgroundColor: '#0c436dff', color: '#ffffff' }}
                            label=""
                            shape="circle"
                        />
                        <span className="headerText">Unknown</span>
                    </>
                )}
        </div>
    )
}

export default React.memo(MenuHeader)