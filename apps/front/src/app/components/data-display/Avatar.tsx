import { forwardRef } from 'react';

interface AvatarProps
  extends React.ClassAttributes<HTMLDivElement>,
    React.HTMLAttributes<HTMLDivElement> {
  name: string;
}

function getUserColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  return `hsl(${hash % 360}, 50%, 40%)`;
}

function getUserInitials(name: string) {
  const split = name.split(' ');
  if (split.length > 1) {
    return `${split[0][0].toUpperCase()}${split[
      split.length - 1
    ][0].toUpperCase()}`;
  }

  return `${split[0][0].toUpperCase()}${split[0][1]?.toUpperCase()}`;
}

const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ name, className, ...props }, ref) => {
    return (
      <div
        {...props}
        ref={ref}
        className={className}
        css={{
          display: 'flex',
          width: '2rem',
          height: '2rem',
          borderRadius: '50%',
          backgroundColor: getUserColor(name),
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
        }}
      >
        <div css={{ position: 'relative', top: -1 }}>
          {getUserInitials(name)}
        </div>
      </div>
    );
  },
);

export default Avatar;
