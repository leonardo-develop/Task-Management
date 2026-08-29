namespace TaskManager.API.Models
{
    public class TaskItem
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Priority { get; set; } = "Low"; // Low, Medium, High
        public bool IsDone { get; set; } = false;
    }
}