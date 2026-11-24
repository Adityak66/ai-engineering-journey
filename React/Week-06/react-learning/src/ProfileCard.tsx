// Reusable summary card component accepting strongly-typed props.
export interface ProfileCardProps {
  name: string
  occupation: string
  location: string
}

function ProfileCard({ name, occupation, location }: ProfileCardProps) {
  return (
    <article className="profile">
      <h2>{name}</h2>
      <p>{occupation}</p>
      <p>{location}</p>
    </article>
  )
}

export default ProfileCard
