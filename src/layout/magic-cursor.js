import React from 'react'

export default function MagicCursor() {
    return (
        <div>
            {/* MAGIC CURSOR */}
            <div className="mouse-cursor cursor-outer" aria-hidden="true" />
            <div className="mouse-cursor cursor-inner" aria-hidden="true" />
            {/* /MAGIC CURSOR */}
        </div>

    )
}
