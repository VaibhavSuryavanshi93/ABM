export default function TeamCard({ member }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden self-center">
      
      {/* Image Placeholder */}
      <div className="h-90 bg-gradient-to-br from-blue-600 to-pink-400 flex items-center justify-center relative">
        <img
          src={member.image}
          alt={member.name}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
      </div>

      {/* Content */}
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-black mb-1">
          {member.name}
        </h3>

        <p className="text-blue-600 font-semibold text-sm mb-3">
          {member.role}
        </p>

        <p className="text-black/70 text-sm">
          {member.description}
        </p>
      </div>
    </div>
  );
}
