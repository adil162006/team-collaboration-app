import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { io } from 'socket.io-client'
import { useAuth } from './AuthContext.jsx'

const SocketContext = createContext(null)

export const SocketProvider = ({ children }) => {
  const { token } = useAuth()
  const [socket, setSocket] = useState(null)

  useEffect(() => {
    if (!token) {
      if (socket) socket.disconnect()
      setSocket(null)
      return
    }
    const s = io(import.meta.env.VITE_API_URL || 'http://localhost:4000', {
      auth: { token },
    })
    setSocket(s)
    return () => s.disconnect()
  }, [token])

  const value = useMemo(() => ({ socket }), [socket])
  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
}

export const useSocket = () => useContext(SocketContext)

