export function Logo() {
  return (
    <div className="relative group cursor-pointer">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Logo container */}
      <div className="relative flex items-center gap-3">
        {/* Icon/Symbol */}
        <div className="relative">
          <div className="w-10 h-10 rounded-lg glass-effect border border-primary/30 flex items-center justify-center overflow-hidden group-hover:border-primary/60 transition-all duration-300">
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Letters TN */}
            <div className="relative z-10 flex items-center justify-center">
              <span className="text-primary font-bold text-lg tracking-tighter">
                T<span className="text-sm opacity-70">N</span>
              </span>
            </div>
          </div>
          
          {/* Corner accent */}
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        
      
      </div>
    </div>
  );
}
