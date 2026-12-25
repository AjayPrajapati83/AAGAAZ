import { memo } from 'react';
import { TeamMember } from '@/types';
import Image from 'next/image';

interface DepartmentRowProps {
  department: string;
  members: TeamMember[];
}

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
};

function DepartmentRowComponent({ department, members }: DepartmentRowProps) {
  return (
    <div className="w-full">
      {/* Department Title */}
      <h3 
        className="text-2xl md:text-3xl font-bold text-center"
        style={{ 
          marginBottom: '48px',
          background: 'linear-gradient(135deg, #F2C66D 0%, #7FE7F0 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '0.05em',
          textTransform: 'uppercase'
        }}
      >
        {department}
      </h3>

      {/* Members Grid - Centered */}
      <div className="flex justify-center w-full" style={{ marginBottom: '48px' }}>
        <div className={`flex flex-wrap justify-center gap-6 md:gap-8 ${
          members.length === 4 
            ? 'max-w-7xl' 
            : members.length === 3 
            ? 'max-w-5xl' 
            : members.length === 2 
            ? 'max-w-4xl'
            : 'max-w-3xl'
        }`}>
          {members.map((member, i) => (
            <div
              key={`${department}-${i}`}
              className="group flex flex-col items-center"
              style={{
                willChange: 'transform',
                transition: 'transform 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Image Card */}
              <div 
                className="rounded-2xl p-6 md:p-8 border-2 border-white/20 mb-3 relative overflow-hidden"
                style={{
                  background: 'rgba(17, 24, 39, 0.6)',
                  backdropFilter: 'blur(10px)',
                  transition: 'border-color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(242, 198, 109, 0.6)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                }}
              >
                {/* Team Member Image */}
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-xl bg-gradient-to-br from-[#F2C66D]/20 to-[#7FE7F0]/20 flex items-center justify-center relative overflow-hidden">
                  {member.photo ? (
                    <>
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        className="object-cover rounded-xl"
                        loading="lazy"
                        onError={(e) => {
                          const target = e.target as HTMLElement;
                          target.style.display = 'none';
                          const sibling = target.nextElementSibling as HTMLElement;
                          if (sibling) sibling.style.display = 'block';
                        }}
                      />
                      {/* Placeholder Icon - hidden by default, shown on error */}
                      <div 
                        className="w-20 h-20 md:w-28 md:h-28 text-white/30" 
                        style={{ zIndex: 1, display: 'none' }}
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                        </svg>
                      </div>
                    </>
                  ) : (
                    <div className="w-20 h-20 md:w-28 md:h-28 text-white/30">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                  )}
                </div>
              </div>

              {/* Member Name */}
              <p className="text-base md:text-lg font-semibold text-white text-center">
                {member.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export const DepartmentRow = memo(DepartmentRowComponent);
export default DepartmentRow;
