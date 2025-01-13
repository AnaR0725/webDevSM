function mysalCon() {
    try {
        Class.forName("com.mysql.jdbc.Driver");
        con = DriverManager.getConnection("jdbc:mysql://localhost:3306/school_manager_ana", "root", "password");
    }
    catch (Exception e)
    {
        e.printStackTrace();
    }
}