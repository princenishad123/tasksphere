export const formateDate = (date) => {
    const IndDate = new Date(date)
    const formattedDate = IndDate.toLocaleDateString('en-IN', {
       day: '2-digit',
       month: 'short',
          year: 'numeric'
      }).replace(/-/g, ' ');
    
    return formattedDate;
}