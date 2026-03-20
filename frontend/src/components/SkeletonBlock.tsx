function SkeletonBlock({type}){

  return(
    <div style={{
      background:"#f1f1f1",
      padding:"16px",
      borderRadius:"8px",
      marginBottom:"10px"
    }}>
      Generating {type}...
    </div>
  )
}

export default SkeletonBlock